import TechIcon from './TechIcon';

export default function Chip({ name }) {
  return <span className="chip"><TechIcon name={name} />{name}</span>;
}
