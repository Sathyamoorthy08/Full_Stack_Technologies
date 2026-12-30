import { BookOpen, GraduationCap } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { student } from '../data/student';

export function Header() {
  return <header className="site-header"><div className="header-inner">
    <Link className="brand" to="/" aria-label="Practical Record home"><span className="brand-mark"><GraduationCap size={22} /></span><span><strong>{student.courseTitle}</strong><small>{student.recordTitle}</small></span></Link>
    <nav aria-label="Main navigation"><NavLink to="/" end>Contents</NavLink><a href="/experiment/1">Experiment 01</a></nav>
  </div></header>;
}

export function Footer() {
  return <footer className="site-footer"><div className="footer-inner"><div className="footer-brand"><BookOpen size={18}/><span>{student.courseTitle} <b>|</b> {student.recordTitle}</span></div><div>{student.name} <b>|</b> {student.rollNumber}</div><div>Department of {student.department} <b>|</b> Batch {student.batch}</div><small>© {new Date().getFullYear()} · Academic practical record</small></div></footer>;
}
