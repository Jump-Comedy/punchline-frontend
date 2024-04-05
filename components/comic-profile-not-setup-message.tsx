import { Message } from "./message";

const message = `We pay out to your Stripe account which you have to setup under 'Payments'. It can be setup in five minutes after which you can collect tips.`;
const title = "Setup your Stripe Account";
export default function ComicProfileNotSetupMessage() {
  return <Message message={message} type={"warning"} title={title} />;
}
