import Message from './Message';

const MessageList = ({ name, messages }) => (
    <>
        {messages.map((message, index) => (
            <Message key={index} name={name} message={message} />
        ))}
    </>
);

export default MessageList;