import './FacultyTable.css';

export default function FacultyTable({data}) {

    return (
        <div className="container">
            <h2>Faculty Details</h2>

            <table border={1}>

                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Department</th>
                        <th>Designation</th>
                        <th>Experience</th>
                    </tr>
                </thead>

                <tbody>
                    {data?.map((val) => {
                        return(
                            <tr key={val?.id}>
                                <td>{val?.id}</td>
                                <td>{val?.name}</td>
                                <td>{val?.department}</td>
                                <td>{val?.designation}</td>
                                <td>{val?.experience}</td>
                            </tr>
                        )
                    })}
                </tbody>

            </table>
        </div>
    )
}
