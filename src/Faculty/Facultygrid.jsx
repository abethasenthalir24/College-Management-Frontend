import './Facultygrid.css';

export default function Facultygrid({data}) {

    return (
        <div className="container">
            <h2>Faculty Details</h2>

            <div className="gridContainer">

                {data?.map((val) => {
                    return(
                        <div key={val?.id}>
                            <h3>{val?.name}</h3>
                            <p>{val?.department}</p>
                            <p>{val?.designation}</p>
                            <p>{val?.experience}</p>
                        </div>
                    )
                })}

            </div>
        </div>
    )
}
