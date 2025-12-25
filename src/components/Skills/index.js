import './index.css'

const Skills = props => {
  const {skillsDetails} = props
  const {imageUrl, name} = skillsDetails
  return (
    <li className="skill-image-cotainer">
      <img src={imageUrl} className="skill-image" alt={name} />
      <p className="skill-name">{name}</p>
    </li>
  )
}

export default Skills
