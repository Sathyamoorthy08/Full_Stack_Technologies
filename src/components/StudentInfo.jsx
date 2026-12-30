import { student } from '../data/student';
const fields = [['Student name', student.name], ['Roll number', student.rollNumber], ['Department', student.department], ['Batch', student.batch], ['Academic year', student.academicYear]];
export function StudentInfo() { return <section className="student-panel" aria-label="Student information"><div className="student-panel-title">Student information</div><dl>{fields.map(([label,value]) => <div className="info-field" key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></section>; }
