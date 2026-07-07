import type { CourseItem, PartItem } from "../App"

const totalOfCours = (course: CourseItem) => course.parts.reduce((acc, cur) => acc + cur.exercises, 0)

export  const Course = (props: { course: CourseItem }) => <>
  <Header course={props.course} />
  <Content parts={props.course.parts} />
  <Total total={totalOfCours(props.course)} />
</>


const Header = (props: { course: CourseItem }) =>
  <h1>{props.course.name}</h1>


const Content = (props: { parts: PartItem[] }) => (<>
  {props.parts.map(part => (<Part key={part.id} part={part} />))}
</>
)

const Part = (props: { part: PartItem }) => (<p>
  {props.part.name} {props.part.exercises}
</p>)

const Total = (props: { total: number }) => <b>total of {props.total} exercises</b>