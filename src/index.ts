import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
    token : process.env.SLACK_BOT_TOKEN,
    signingSecret : process.env.SLACK_SIGNING_SECRET,
});
(async () => {
    app.event("member_joined_channel", async ({ event, say }) => {
        if (event.channel == process.env.CHANNEL_ID){
            await say(`YOOOOOOO <@${event.user}> WASSGUD! WELCOME TO THE HOOD! :sk1::sk2::sk3::sk4::sk5::sk6::sk7::sk8: `)
        }
    })

app.message('queso', async ({ message, say }) => {
  if (
    message.subtype === undefined ||
    message.subtype === 'bot_message' ||
    message.subtype === 'file_share' ||
    message.subtype === 'thread_broadcast'
  ) {
    await say('queso is the GOAT');
  }
});

app.command('/hexa', async ({ command, ack, respond }) => {
  await ack();
  await respond('Hexa-Programmer is an independent software dev!');
});
    await app.start(process.env.PORT || 3000);
    app.logger.info(`Your slack bot is running!`)
})();
