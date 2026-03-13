import './Studentgrid.css';

export default function Studentgrid({data}) {

    return (
        <div className="container">
            <h2>Student Details</h2>

            <div className="gridContainer">

                {data?.map((val) => {
                    return(
                        <div key={val?.id}>
                            <h3>{val?.name}</h3>
                            <p>{val?.course}</p>
                            <p>{val?.rollno}</p>
                            <p>{val?.duration}</p>
                            <p>{val?.regno}</p>
                        </div>
                    )
                })}

            </div>
        </div>
    )
}
