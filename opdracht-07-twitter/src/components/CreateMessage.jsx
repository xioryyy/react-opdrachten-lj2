const CreateMessage = ({textInput, setTextInput, message, setMessage}) => {
const userInputHandler = (e) =>{
    setTextInput(e.target.value)
}

const submitMessageHandler = (e) => {
e.preventDefault();
setMessage([...message, textInput])
setTextInput('');
}

    return ( 
    <form className="message-form" onSubmit={submitMessageHandler}>
        <h2>Nieuw Bericht</h2>
<textarea cols="50" rows="5" value={textInput} onChange={userInputHandler}></textarea>
<button type="submit">Toevoegen</button>

    </form>

     );
}
 
export default CreateMessage;