import {useSelector} from "react-redux";
import {selectMessages} from "../store/messages-slice";

export default function Messages() {
    const messages = useSelector(selectMessages);

    return <ul>
        {messages && messages.map( (m, i) => (<li key={i}>{m}</li>))}
    </ul>
}