import { useState } from "react";
import "../TitlesModal.css";
import toast, { Toaster } from "react-hot-toast";
import { API_BASE_URL } from "../../../config";

const DeleteModal = (props) => {
    const [result, setResult] = useState("")

    const deleteTitleFromServer = async (e) => {
        e.preventDefault();
        setResult("Sending...")

        const response = await fetch(`${API_BASE_URL}/api/titles/${props.id}`,{
            method:"DELETE"
        });

        if (response.status===200){
            setResult("Successfully Deleted")
            props.close()
            props.return()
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
                    <p className="section-label">{result}</p>
                </div>
            </div>
        </div>
    )
};

export default DeleteModal;