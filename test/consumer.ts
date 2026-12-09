import { TelegramAPI, Telegram, ITelegramResponse } from '@alximicus/simple-node-telegram-bot-api';

const api = new TelegramAPI('token');
const bot: Telegram.Bot = api;
const user: ITelegramResponse<Telegram.BotFullInfo> = api.getMe();
user.then(({ result }) => { const canJoin: boolean = result.can_join_groups; void canJoin; });
const photo: Telegram.InputFile = { file: Buffer.from('photo'), name: 'photo.jpg' };
const message: ITelegramResponse<Telegram.Message> = api.sendPhoto({ chat_id: 1, photo });
const params: Telegram.Params.SendMessage = { chat_id: 1, text: 'Hello' };
bot.sendMessage(params);
// Ephemeral replies can omit chat_id in Bot API 10.4+.
api.sendMessage({ text: 'Hello', ephemeral_message_parameters: { callback_query_id: 'query-id' } });
// @ts-expect-error text remains required
api.sendMessage({ chat_id: 1 });
// @ts-expect-error result is BotFullInfo, not Message
const wrong: ITelegramResponse<Telegram.Message> = api.getMe();
void user;
void message;
void wrong;
