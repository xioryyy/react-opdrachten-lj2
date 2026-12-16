import Message from './Message';
const MessageList = ({name, message}) => {
    return (
<>
{message.map((messageItem, index) => (
<Message key={index} name={name} message={messageItem}/>
))}
</>
      );
}
 
export default MessageList;