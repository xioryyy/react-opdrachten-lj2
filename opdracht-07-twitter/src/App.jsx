import { useState } from 'react';
import './App.css'
import CreateMessage from './components/CreateMessage'
import MessageList from './components/MessageList'

function App() {
  const [textInput, setTextInput] = useState('');
  const [messages, setMessages] = useState([]);
  let name = "Senna";
  return (
<>
<CreateMessage
  textInput={textInput}
  setTextInput={setTextInput}
  messages={messages}
  setMessages={setMessages}
/>
<MessageList name={name} messages={messages} />
</>

  );
}

export default App
