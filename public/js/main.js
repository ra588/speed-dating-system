function message() {
	const client = new WebSocket('ws://localhost:8081');

	const textArea = document.getElementById('textarea');

	client.onmessage = msg => {
		const newMessage = document.createElement('tr');
		const user = document.createElement('td');
		const message = document.createElement('td');
		var msg = JSON.parse(msg.data);
		message.innerText = msg.data;
		user.innerText = msg.user;

		newMessage.appendChild(user);
		newMessage.appendChild(message);

		textArea.appendChild(newMessage);
	};

	// Wait for the client to connect using async/await
	client.onopen = () => {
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

function starter() {
	console.log("STARTER");
	message()
}

document.addEventListener('DOMContentLoaded', starter)
