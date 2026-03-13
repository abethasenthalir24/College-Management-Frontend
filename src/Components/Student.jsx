import './Student.css';

export default function Student({ data }) {

  return (
    <div className="container">
      <h2>Student Details</h2>

      <table border="1">

        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Course</th>
            <th>Roll No</th>
            <th>Reg No</th>
            <th>Duration</th>
          </tr>
        </thead>

        <tbody>
          {data?.map((val) => (
            <tr key={val?.id || val?._id}>
              <td>{val?.id || val?._id}</td>
              <td>{val?.name}</td>
              <td>{val?.course}</td>
              <td>{val?.rollno}</td>
              <td>{val?.regno}</td>
              <td>{val?.duration}</td>
            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
}
