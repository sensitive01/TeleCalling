const client = require('ari-client');
const socketService = require('./socketService');
const CDR = require('../models/CDR');

let ariClient;
let channelList = new Map(); // Store active channels

const connect = async () => {
    try {
        console.log('Connecting to Asterisk ARI...');
        client.connect(
            process.env.ASTERISK_ARI_URL,
            process.env.ASTERISK_ARI_USER,
            process.env.ASTERISK_ARI_PASS
        )
            .then(function (cl) {
                console.log('ARI Connected');
                ariClient = cl;
                ariClient.start(process.env.ASTERISK_APP_NAME);
                registerStasisEvents();
            })
            .catch(function (err) {
                console.error('ARI Connection Error:', err.message);
            });

    } catch (error) {
        console.error('ARI Connect Exception:', error);
    }
};

const registerStasisEvents = () => {
    if (!ariClient) return;

    // StasisStart: Call enters the application
    ariClient.on('StasisStart', (event, channel) => {
        console.log(`Channel ${channel.name} entered Stasis`);
        channelList.set(channel.id, channel);

        // Notify frontend via Socket.io
        socketService.emit('call_started', {
            id: channel.id,
            caller: channel.caller,
            state: channel.state
        });

        // Answer and Record
        channel.answer(function (err) {
            if (err) { throw err; }

            // Start Recording
            const recordingName = `rec-${channel.id}`;
            channel.record({ name: recordingName, format: 'wav' }, (err, liveRecording) => {
                if (err) console.error("Recording failed", err);
                else console.log(`Recording started for ${channel.id}`);
            });
        });
    });

    // StasisEnd: Call leaves the application
    ariClient.on('StasisEnd', async (event, channel) => {
        console.log(`Channel ${channel.name} left Stasis`);
        channelList.delete(channel.id);

        // Save CDR
        try {
            await CDR.create({
                callId: channel.id,
                caller: channel.caller ? channel.caller.number : 'Unknown',
                callee: 'System',
                direction: 'inbound',
                startTime: new Date(channel.creationtime),
                endTime: new Date(),
                status: 'answered',
                recordingUrl: `rec-${channel.id}.wav`
            });
            console.log("CDR Saved");
        } catch (error) {
            console.error("Error saving CDR", error);
        }

        socketService.emit('call_ended', {
            id: channel.id
        });
    });

    // ChannelStateChange
    ariClient.on('ChannelStateChange', (event, channel) => {
        socketService.emit('channel_state_change', {
            id: channel.id,
            state: channel.state
        });
    });
};

// Example function to originate a call (Click-to-Call)
const originateCall = async (endpoint, extension) => {
    if (!ariClient) throw new Error("ARI not connected");

    return new Promise((resolve, reject) => {
        ariClient.channels.originate({
            endpoint: endpoint, // e.g., PJSIP/1001
            extension: extension,
            context: 'from-internal',
            priority: 1,
            app: process.env.ASTERISK_APP_NAME
        }, (err, channel) => {
            if (err) reject(err);
            resolve(channel);
        });
    });
};

module.exports = {
    connect,
    originateCall
};
