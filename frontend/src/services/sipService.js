import { UserAgent, Registerer, Inviter, SessionState } from 'sip.js';

class SipService {
    constructor() {
        this.userAgent = null;
        this.registerer = null;
        this.currentSession = null;
        this.mediaElement = null; // Remote audio/video element
        this.callbacks = {
            onInvite: () => { },
            onConnect: () => { },
            onDisconnect: () => { },
        };
    }

    init(config, mediaElement) {
        this.mediaElement = mediaElement;

        // Auto-detect WSS URL if in production
        const wsUrl = config.websocketUrl || 'wss://localhost:8089/ws';

        const uri = UserAgent.makeURI(`sip:${config.extension}@${config.domain}`);

        const transportOptions = {
            server: wsUrl,
        };

        this.userAgent = new UserAgent({
            uri,
            transportOptions,
            authorizationUsername: config.username,
            authorizationPassword: config.password,
            sessionDescriptionHandlerFactoryOptions: {
                peerConnectionOptions: {
                    rtcConfiguration: {
                        iceServers: [{ urls: 'stun:stun.l.google.com:19302' }]
                    }
                }
            },
            delegate: {
                onConnect: () => {
                    console.log('SIP Connected');
                    this.callbacks.onConnect();
                },
                onDisconnect: (error) => {
                    console.log('SIP Disconnected', error);
                    this.callbacks.onDisconnect();
                },
                onInvite: (invitation) => {
                    console.log('Incoming Call', invitation);
                    this.currentSession = invitation;
                    this.bindSessionEvents(invitation);
                    this.callbacks.onInvite(invitation);
                },
            },
        });

        this.userAgent.start().then(() => {
            this.registerer = new Registerer(this.userAgent);
            this.registerer.register();
        });
    }

    bindSessionEvents(session) {
        session.stateChange.addListener((newState) => {
            console.log(`Session state changed to ${newState}`);
            if (newState === SessionState.Established) {
                this.setupRemoteMedia(session);
            }
            if (newState === SessionState.Terminated) {
                this.currentSession = null;
            }
        });
    }

    setupRemoteMedia(session) {
        if (session.sessionDescriptionHandler && this.mediaElement) {
            const pc = session.sessionDescriptionHandler.peerConnection;
            const remoteStream = new MediaStream();

            pc.getReceivers().forEach((receiver) => {
                if (receiver.track) {
                    remoteStream.addTrack(receiver.track);
                }
            });

            console.log('Attaching remote stream to media element');
            this.mediaElement.srcObject = remoteStream;
            this.mediaElement.play().catch(e => console.error('Play error:', e));
        }
    }

    call(target, enableVideo = false) {
        if (!this.userAgent) return;
        const targetURI = UserAgent.makeURI(target);
        if (!targetURI) return;

        // Call Options to enable Audio/Video
        const options = {
            sessionDescriptionHandlerOptions: {
                constraints: {
                    audio: true,
                    video: enableVideo
                }
            }
        };

        this.currentSession = new Inviter(this.userAgent, targetURI);
        this.bindSessionEvents(this.currentSession);
        this.currentSession.invite(options);
        return this.currentSession;
    }

    answer(enableVideo = false) {
        if (this.currentSession) {
            const options = {
                sessionDescriptionHandlerOptions: {
                    constraints: {
                        audio: true,
                        video: enableVideo
                    }
                }
            };
            this.currentSession.accept(options);
        }
    }

    hangup() {
        if (this.currentSession) {
            switch (this.currentSession.state) {
                case SessionState.Initial:
                case SessionState.Establishing:
                    if (this.currentSession instanceof Inviter) {
                        this.currentSession.cancel();
                    } else {
                        this.currentSession.reject();
                    }
                    break;
                case SessionState.Established:
                    this.currentSession.bye();
                    break;
            }
        }
    }

    setCallbacks(callbacks) {
        this.callbacks = { ...this.callbacks, ...callbacks };
    }
}

export const sipService = new SipService();
