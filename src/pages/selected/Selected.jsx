import { NavLink, useSearchParams, useNavigate } from "react-router-dom"
import { useState, useEffect } from "react"
import axios from "axios"
import DetailCard from "../../components/detailcard/DetailCard"
import "./Selected.css"
import { API_BASE_URL } from "../../config"
import EditModal from "../../components/titlesmodal/editmodal/EditModal"
import DeleteModal from "../../components/titlesmodal/deletemodal/DeleteModal"

const Selected = (props) => {
    const [titles, setTitles] = useState([]);
    const [SearchParams] = useSearchParams();
    const [showingEdit, setShowingEdit] = useState(false);
    const [showingDelete, setShowingDelete] = useState(false);
    const [title, setTitle] = useState(props)

    const navigate = useNavigate()

    const returnToLibrary = () => {
        navigate(`/${titles.type === "Light Novel" ? "lightnovels" : titles.type}`)
    }

    const showEdit = () => {
        setShowingEdit(true)
    }

    const hideEdit = () => {
        setShowingEdit(false)
    }

    const showDelete = () => {
        setShowingDelete(true)
    }

    const hideDelete = () => {
        setShowingDelete(false)
    }

    const updateTitle = (title) => {
        setTitle(title);
      };


    
    useEffect(()=>{
        const loadTitles = async () => {
            let response = await axios.get(`${API_BASE_URL}/api/titles`);
            const pageid = (SearchParams.get("id"))
            let match = response.data.find(title => title._id === pageid)
            setTitles(match)  
        };

        loadTitles();
    },[])


    return(
        <div>
            <section id="edit-links">
                
            </section>
            <p>
                <NavLink to={titles.type === "Anime" ? "/anime" : titles.type === "Manga" ? "/manga" : "/lightnovels"} id="back-btn" className="nav-link">Back to {titles.type === "Light Novel" ? "Light Novels" : titles.type}</NavLink>
                <button className="selected-button" onClick={showEdit}>Edit</button>
                <button className="selected-button" id="selected-delete" onClick={showDelete}>Delete</button>
            </p>
            <DetailCard
            coverfull={titles.coverfull}
            rating={titles.rating}
            name={titles.name}
            status={titles.status}
            year={titles.year}
            count={titles.count}
            type={titles.type}
            genre={titles.genre}
            description={titles.description}
            trailer={titles.trailer}
            />
            <div>
            {showingEdit && <EditModal
            coverfull={titles.coverfull}
            rating={titles.rating}
            name={titles.name}
            status={titles.status}
            year={titles.year}
            count={titles.count}
            type={titles.type}
            genres={titles.genre}
            description={titles.description}
            trailer={titles.trailer}
            id={titles._id}
            close={hideEdit}
            updateTitle={updateTitle}
            />}
            </div>
            <div>
                {showingDelete && <DeleteModal
                name={titles.name}
                type={titles.type}
                id={titles._id}
                close={hideDelete}
                return={returnToLibrary}
                />}
            </div>
        </div>
    )
}

export default Selected