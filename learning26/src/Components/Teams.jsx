/**
 * Teams Component
 * - Displays a list of IPL teams in a Bootstrap table using `.map()`.
 * - Links each team logo to its dynamic detail route (`/teamdetail/:id`).
 */
import React from "react";
import { Link } from "react-router-dom";

export const Teams = () => {
    const iplTeams = [
        {
            id: 1,
            shortName: "CSK",
            thumbnail:
                "https://documents.iplt20.com/ipl/CSK/Logos/Logooutline/CSKoutline.png",
        },
        {
            id: 2,
            shortName: "MI",
            thumbnail:
                "https://documents.iplt20.com/ipl/MI/Logos/Logooutline/MIoutline.png",
        },
        {
            id: 3,
            shortName: "RCB",
            thumbnail:
                "https://documents.iplt20.com/ipl/RCB/Logos/Logooutline/RCBoutline.png",
        },
        {
            id: 4,
            shortName: "KKR",
            thumbnail:
                "https://documents.iplt20.com/ipl/KKR/Logos/Logooutline/KKRoutline.png",
        },
        {
            id: 5,
            shortName: "SRH",
            thumbnail:
                "https://documents.iplt20.com/ipl/SRH/Logos/Logooutline/SRHoutline.png",
        },
        {
            id: 6,
            shortName: "DC",
            thumbnail:
                "https://documents.iplt20.com/ipl/DC/Logos/Logooutline/DCoutline.png",
        },
        {
            id: 7,
            shortName: "PBKS",
            thumbnail:
                "https://documents.iplt20.com/ipl/PBKS/Logos/Logooutline/PBKSoutline.png",
        },
        {
            id: 8,
            shortName: "RR",
            thumbnail:
                "https://documents.iplt20.com/ipl/RR/Logos/Logooutline/RRoutline.png",
        },
        {
            id: 9,
            shortName: "GT",
            thumbnail:
                "https://documents.iplt20.com/ipl/GT/Logos/Logooutline/GToutline.png",
        },
        {
            id: 10,
            shortName: "LSG",
            thumbnail:
                "https://documents.iplt20.com/ipl/LSG/Logos/Logooutline/LSGoutline.png",
        },
    ];

    return (
        <div className="container my-4 text-center">
            <h2 className="mb-4 fw-bold">IPL Teams</h2>
            <table className="table table-hover table-bordered align-middle shadow-sm">
                <thead className="table-dark">
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Banner</th>
                    </tr>
                </thead>
                <tbody>
                    {iplTeams.map((team) => {
                        return (
                            <tr key={team.id}>
                                <td>{team.id}</td>
                                <td>{team.shortName}</td>
                                <td>
                                    <Link to={`/teamdetail/${team.id}`}>
                                        <img
                                            style={{ height: "60px", width: "60px" }}
                                            src={team.thumbnail}
                                        ></img>
                                    </Link>
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
};