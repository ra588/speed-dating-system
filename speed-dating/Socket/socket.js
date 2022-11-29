import { WebSocket } from 'ws';
console.log(__filename)

/**
  * Function to get and start a socket on
  * @param port is the port to start the socket on
  * @param address is the address for the socket to listen on
  * @return a WebSocket-object living in a worker-thread
  */
export function getSocket(port, address) {
  console.log("STARTER");
  message(port, address);
}

/**
  * Function to get a websocket
  * @param socket is the socket to start the websocket on
  * @param address is the address for the websocket to listen in on
  * @return a WebSocket-object
  */
function message(socket, address) {
  const client = new WebSocket(`wss://${address}:${socket}`);

  const textArea = null;
  if(document !== null) textArea = document.getElementById('textarea');

  client.onmessage = msg => {
    if (document !== null) {
      const newMessage = document.createElement('tr');
      const user = document.createElement('td');
      const message = document.createElement('td');
      var msg = JSON.parse(msg.data);
      message.innerText = msg.data;
      user.innerText = msg.user;

      newMessage.appendChild(user);
      newMessage.appendChild(message);

      textArea.appendChild(newMessage);
    }
  };

  // Wait for the client to connect using async/await
  client.onopen = () => {
    if (document !== null) {
      const printer = document.getElementById('text');
      printer.disabled = false;
      document.getElementById('submit').addEventListener('click', () => {
        const content = {
          user: "name",
          data: printer.value
        }
        client.send(JSON.stringify(content));
        printer.value = "";
      })
    }
  }

  client.onclose = (msg) => {
    if (document !== null) {
      const userAgent = navigator.userAgent.toLowerCase();
      const phone = userAgent.indexOf("android") > -1 || userAgent.indexOf("iphone") > -1;
      if (phone) {
        setTimeout(connect, 500);
      }
    }
  }
}
