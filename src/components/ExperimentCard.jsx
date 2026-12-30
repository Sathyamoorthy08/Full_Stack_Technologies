import { ArrowUpRight, BookOpenText } from 'lucide-react';
import { Link } from 'react-router-dom';
export function ExperimentCard({ experiment }) { return <article className="experiment-card"><div className="experiment-number">EXPERIMENT <strong>{experiment.number}</strong></div><div className="experiment-copy"><h3>{experiment.title}</h3><p>{experiment.description}</p></div><Link className="view-link" to={experiment.route}><BookOpenText size={17}/> View Experiment <ArrowUpRight size={16}/></Link></article>; }
