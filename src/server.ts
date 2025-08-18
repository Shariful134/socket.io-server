import { server } from "./app";
import config from "./app/config";

server.listen(config.port as string ,() => {
  console.log('Your socket.io server is running on port:5000');
});