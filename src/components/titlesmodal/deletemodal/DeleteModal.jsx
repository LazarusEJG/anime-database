import { useState } from "react";
import "../TitlesModal.css";
import toast, { Toaster } from "react-hot-toast";
import { API_BASE_URL } from "../../../config";

const DeleteModal = (props) => {
    const [result, setResult] = useState("")
    const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

    const deleteTitleFromServer = async (e) => {
        e.preventDefault();
        setResult(toast("Sending Request", {style: {border: '1px solid rgba(124, 58, 237, 0.4)',padding: '16px',color: 'rgba(124, 58, 237, 0.4)', background: '#07070F'}, iconTheme: { primary: 'rgba(124, 58, 237, 0.4)', secondary: '#FFFAEE',}}))
        await sleep(4000); 

        const response = await fetch(`${API_BASE_URL}/api/titles/${props.id}`,{
            method:"DELETE"
        });

        if (response.status===200){
            setResult(toast.success(`${props.type} Sucessfully Deleted!`, {style: {border: '1px solid rgba(124, 58, 237, 0.4)',padding: '16px',color: 'rgba(124, 58, 237, 0.4)', background: '#07070F'}, iconTheme: { primary: 'rgba(124, 58, 237, 0.4)', secondary: '#FFFAEE',}, duration:1900}))
            await sleep(2000)
            props.close()
            props.return()
        } else {
            setResult(toast.error("Error Editing Title"), {style: {border: '1px solid rgba(124, 58, 237, 0.4)',padding: '16px',color: 'rgba(124, 58, 237, 0.4)',background: '#07070F'}, iconTheme: {primary: 'rgba(124, 58, 237, 0.4)',secondary: '#FFFAEE',}})
            await sleep(2000);
        }
    }

    return (
        <div id="title-dialog" className="w3-modal">
            <Toaster
                position="bottom-center"
            />
            <div className="w3-modal-content" id="title-add-container">
                <div className="w3-container">
                    <span id="dialog-close" className="w3-button w3-display-topright" onClick={props.close}>
                        &times;
                    </span>
                </div>
                <div id="title-dialog-content">
                    <h3>Are you sure you want to delete {props.name}?</h3>
                    <p>
                        <button onClick={props.close} className="title-button">No</button>
                        <button className="title-button" onClick={deleteTitleFromServer}>Yes</button>
                    </p>
                </div>
            </div>
        </div>
    )
};

export default DeleteModal;