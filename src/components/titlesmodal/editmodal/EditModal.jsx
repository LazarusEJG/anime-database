import { useState } from "react";
import "../TitlesModal.css";
import { API_BASE_URL } from "../../../config";
import toast, { Toaster } from "react-hot-toast";

const EditModal = (props) => {
    const [type, setType] = useState("Anime");
    const [result, setResult] = useState("")
    const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

    const editTitleOnServer = async (e) => {
        e.preventDefault();
        setResult(toast("Sending Request", {style: {border: '1px solid rgba(124, 58, 237, 0.4)',padding: '16px',color: 'rgba(124, 58, 237, 0.4)', background: '#07070F'}, iconTheme: { primary: 'rgba(124, 58, 237, 0.4)', secondary: '#FFFAEE',}}))
        await sleep(4000); 

        const formData = new FormData(e.target);
        formData.set("rating", Number(e.target.rating.value))
        formData.set("year", Number(e.target.year.value))

        const response = await fetch(`${API_BASE_URL}/api/titles/${props.id}`, {
            method:"PUT",
            body:formData
        })

        if(response.status === 200) {
        setResult(toast.success(`${props.type} Sucessfully Updated!`, {style: {border: '1px solid rgba(124, 58, 237, 0.4)',padding: '16px',color: 'rgba(124, 58, 237, 0.4)', background: '#07070F'}, iconTheme: { primary: 'rgba(124, 58, 237, 0.4)', secondary: '#FFFAEE',}}))
        await sleep(2000)
            props.close()
            props.updateTitle(await response.json())
            window.location.reload();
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
                    <form id="title-add-form" onSubmit={editTitleOnServer}>
                        <h1 className="section-label">Edit Title</h1>
                        <p>
                            <label className="section-label" htmlFor="name">Title Name:</label>
                            <input className="title-text-area" type="text" id="name" name="name" required minLength={3} defaultValue={props.name}/>
                        </p>
                        <p>
                            <label className="section-label" htmlFor="cover">Cover</label>
                            <input className="section-label" name="cover" id="cover" type="file" accept="images/"></input>
                            <label className="section-label" htmlFor="coverfull">Coverfull</label>
                            <input className="section-label" name="coverfull" id="coverfull" type="file" accept="images/"></input>
                        </p>
                        <p>
                            <label className="section-label" htmlFor="type"></label>
                            <select className="type-field" id="type" name="type" onChange={(e) => setType(e.target.value)} required defaultValue={props.type}>
                                <option>Anime</option>
                                <option>Manga</option>
                                <option>Light Novel</option>
                            </select>
                            <label className="section-label" htmlFor="status"></label>
                            <select className="type-field" id="status" name="status" required defaultValue={props.status}>
                                <option>Completed</option>
                                <option>{`${type === "Anime" ? "Watching" : "Reading"}`}</option>
                                <option>{`${type === "Anime" ? "Plan to Watch" : "Plan to Read"}`}</option>
                                <option>Dropped</option>
                            </select>
                            <label className="section-label" htmlFor="rating">Rating:</label>
                            <input className="title-text-area" type="number" step="0.1" id="rating" name="rating" max={10} min={0} required defaultValue={props.rating}></input>
                            <label className="section-label" htmlFor="count">Count:</label>
                            <input className="title-text-area" id="count" name="count" required defaultValue={props.count}></input>
                            <label className="section-label" htmlFor="year">Year:</label>
                            <input className="title-text-area" id="year" name="year" type="number" required min={1900} defaultValue={props.year}></input>
                        </p>
                        <p>
                            <label className="section-label" htmlFor="trailer">Youtube Trailer Link:</label>
                            <input className="title-text-area-full" id="trailer" name="trailer" defaultValue={props.trailer}></input>               
                        </p>
                        <p>
                            <label className="section-label" htmlFor="genre">Genres:</label>
                            <input className="title-text-area-full" id="genre" name="genre" required minLength={5} defaultValue={props.genres}/>
                        </p>
                        <p>
                            <label className="section-label" htmlFor="description">Description:</label>
                            <textarea className="title-text-area-full" id="description" name="description" required minLength={100} defaultValue={props.description}></textarea>
                        </p>
                        <p className="columns">
                            <button className="title-button" type="submit" >Edit</button>
                        </p>
                    </form>
                </div>
            </div>
        </div>
    )
};

export default EditModal;