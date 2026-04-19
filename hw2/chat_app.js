import { EventEmitter } from "events";

const emiter = new EventEmitter();

emiter.on("message", (user, message) => {
  console.log(`${user}: ${message}`);
});

const sendMessage = (user, message, emiter) => {
  emiter.emit("message", user, message);
};

sendMessage("Mark", "Hello", emiter);
sendMessage("Jay", "Hello!", emiter);
