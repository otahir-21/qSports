import { useDispatch, useSelector } from "react-redux"

import "./AdminClubBarApprovalDashboard.scss"
import { useEffect, useState } from "react"
import { useAuth } from "../../../../../Context/AuthContext"
import { IoClose } from "react-icons/io5"
import { useNavigate } from "react-router-dom"
import { startDeleteClub, startFeatureClub, startUpdateClub } from "../../../../../Actions/clubsAndBarsActions"
import PhoneInput from "react-phone-input-2"
import { dubaiCities } from "../../../../../DataSet/dubaiCities"
import { RiDeleteBin5Fill } from "react-icons/ri"
import { FaSearchLocation } from "react-icons/fa"
import { startApproveClub } from "../../../../../Actions/clubApprovalActions"

export default function AdminClubBarApprovalDashboard() {
    const dispatch = useDispatch()
    const { setAlertMessage, setAlertMessageColor } = useAuth()
    const allClubsBars = useSelector((state) => {
        return state.clubApprovalList.data
            // ?.filter(ele => ele.clubType === "Club")
            // .filter((ele => !ele.isDeleted))
    })

    const [searchBy, setSearchBy] = useState("")
    const [sortBy, setSortBy] = useState("")
    const [showNo, setShowNo] = useState(6)
    const [currentPage, setCurrentPage] = useState(1);

    const getProcessedClubsBars = () => {
        // Apply category and price filters
        let filteredArray = allClubsBars.filter((ele) => {
            if (!ele?.name?.toLowerCase().includes(searchBy)) {
                return false; // If city filter does not match, exclude this item
            }
            return true; // Include the item if it passes the filters
        });
        
        // Sort the array based on selected sort criteria
        if (sortBy === "ApprovedClub") {
            filteredArray = filteredArray.filter(ele => ele.status === "Active");
        } else {
            filteredArray = filteredArray.sort((a, b) => {
                if (sortBy === "Name") {
                    return a?.name.localeCompare(b?.name);
                } else if (sortBy === "City") {
                    return a?.city.localeCompare(b?.city);
                } else if (sortBy === "RegisteredDate") {
                    return new Date(b?.createdAt) - new Date(a?.createdAt);
                }
                return 0; // No sorting
            });
        }
    
        // Slice the array for pagination
        const startIndex = (currentPage - 1) * showNo;
        const endIndex = startIndex + showNo;
        return filteredArray.slice(startIndex, endIndex);
    };
    
    const totalFilteredItems = allClubsBars.filter((ele) => {
        if (!ele?.name?.toLowerCase().includes(searchBy)) {
            return false; // If city filter does not match, exclude this item
        }
        if (sortBy === "ApprovedClub" && ele.status !== "Active") {
            return false;
        }
        return true; // Include the item if it passes the filters
    }).length;
    
    const totalPages = Math.ceil(totalFilteredItems / showNo);
    
    const pageNumbers = [];
    for (let i = 1; i <= totalPages; i++) {
        pageNumbers.push(i);
    }
    
    const handleShow = (e) => {
        setShowNo(Number(e.target.value));
        setCurrentPage(1); // Reset to first page when showNo changes
    };
    
    // Handle Prev and Next clicks
    const handlePrev = () => {
        setCurrentPage((prev) => (prev > 1 ? prev - 1 : prev));
    };
    
    const handleNext = () => {
        setCurrentPage((prev) => (prev < totalPages ? prev + 1 : prev));
    };
    
    // Handle clicking a specific page number
    const handlePageClick = (page) => {
        setCurrentPage(page);
    };

    const handleClear = () => {
        setSearchBy("")
        setSortBy("")
    }

    const formatDateDDMMYYYY = (isoDate) => {
        if (!isoDate) return "";  // Handle empty cases
        const date = new Date(isoDate);
        const day = String(date.getDate()).padStart(2, "0");
        const month = String(date.getMonth() + 1).padStart(2, "0"); // Month starts from 0
        const year = date.getFullYear();
        return `${day}-${month}-${year}`;
    };


    const handleApproveClub = (ClubID) => {
        const confirmation = window.confirm("Are you sure you want to Approve this Club?");
        if (confirmation) {
            dispatch(startApproveClub(ClubID, setAlertMessage, setAlertMessageColor))
        }
    }


    return (
        <section className="admin-club-dashboard-container">
            <div className="header-controls">                
                <div className="search-div">
                    <div className="form-group">
                        <input type="text" className="form-control" value={searchBy} onChange={(e) => {setSearchBy(e.target.value)}} placeholder="Seacrh by Name"/>
                    </div>
                    <div className="search-btn" onClick={() => {handleClear()}}>
                        <IoClose />
                    </div>
                </div>
                <div className="product_filters">
                    <div className="sort-show">
                        <label for="sort-select">Sort:</label>
                        <div className="sort-select-div">
                            <select id="sort-select filter" 
                            value={sortBy} onChange={(e) => {setSortBy(e.target.value)}}
                            >
                                <option value="">Default</option>
                                <option value="Name">Name</option>
                                <option value="City">City</option>
                                <option value="RegisteredDate">Registered Date</option>
                                <option value="ApprovedClub">Approved Club</option>

                            </select>
                        </div>
                    </div>
                    <div className="sort-show">
                        <label for="show-select">Show:</label>
                        <div className="sort-select-div">
                            <select id="show-select" 
                            value={showNo} onChange={(e) => {handleShow(e)}}
                            >
                                <option value={allClubsBars.length}>All</option>
                                <option value="6">6</option>
                                <option value="12">12</option>
                                <option value="24">24</option>
                            </select>
                        </div>
                    </div>
                </div>
            </div>
            <div id="club-dashboard" className="admin-club-dashboard">
                <div className="dashborad-heading">
                    <h1 className='dashborad-main-heading'>All Clubs</h1>
                    <hr className="dashborad-hr-1"/><hr className="dashborad-hr-2"/>
                    {/* <h3 className="dashborad-second-heading">{currentClub?.name}</h3> */}
                </div>
                {getProcessedClubsBars().length > 0 ? (
                    <table className="recent-orders__table">
                        <thead>
                        <tr>
                            <th>CLUB NAME</th>
                            <th>CITY</th>
                            <th>CONTACT PERSON</th>
                            <th>PHONE NO</th>
                            <th>EMAIL</th>
                            <th>REGISTERED DATE</th>
                            <th>STATUS</th>
                            <th>ACTION</th>
                        </tr>
                        </thead>
                        <tbody>
                        {getProcessedClubsBars()?.map((ele, index) => (
                            <tr key={ele?._id}>
                                <td>{ele?.name}</td>
                                <td>{ele?.city}</td>
                                <td>{ele?.contactPerson}</td>
                                <td>{ele?.phoneNo}</td>
                                <td>{ele?.emailAddress}</td>
                                <td>{formatDateDDMMYYYY(ele?.createdAt)}</td>
                                <td>{ele?.status}</td>
                                <td>
                                    <div className="action-div">
                                        <a href="#edit-club"><button className={`edit-profile ${ele?.status === "Active" ? "approved" : ""}`}
                                            onClick={() => {
                                                handleApproveClub(ele._id)
                                            }}
                                        >{ele?.status === "Active" ? "Approved" : "Approve CLub"}</button></a>
                                    </div>
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                ) : (
                    <p>No Event Found, Create new Event</p>
                )}
            </div>
            <div className="footer-controls">
                <div className="footer-pagination">
                    <span
                        disabled={currentPage === 1}
                        className={`prev ${currentPage === 1 ? "disabled" : ""}`}
                        onClick={handlePrev}
                    >
                        ❮
                    </span>
                    {pageNumbers.map((page) => (
                        <span
                            key={page}
                            className={`page-number ${page === currentPage ? "active" : ""}`}
                            onClick={() => handlePageClick(page)}
                        >
                            {page}
                        </span>
                    ))}
                    <span
                        disabled={currentPage === totalPages}
                        className={`next ${currentPage === totalPages ? "disabled" : ""}`}
                        onClick={handleNext}
                    >
                        ❯
                    </span>
                </div>
                <div className="footer-details">
                    Showing {(currentPage - 1) * showNo + 1}-
                    {Math.min(currentPage * showNo, totalFilteredItems)} of {totalFilteredItems} Clubs and Bars
                </div>
            </div>
        </section>
    )
}