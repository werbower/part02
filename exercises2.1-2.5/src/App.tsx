
type PartItem = { id: number, name: string, exercises: number }
type CourseItem = { id: number, name: string, parts: PartItem[] }

export default function App() {
  const courses: CourseItem[] = [
    {
      name: 'Half Stack application development',
      id: 1,
      parts: [
        {
          name: 'Fundamentals of React',
          exercises: 10,
          id: 1
        },
        {
          name: 'Using props to pass data',
          exercises: 7,
          id: 2
        },
        {
          name: 'State of a component',
          exercises: 14,
          id: 3
        },
        {
          name: 'Redux',
          exercises: 11,
          id: 4
        }
      ]
    },
    {
      name: 'Node.js',
      id: 2,
      parts: [
        {
          name: 'Routing',
          exercises: 3,
          id: 1
        },
        {
          name: 'Middlewares',
          exercises: 7,
          id: 2
        }
      ]
    }
  ]

  return (<>
    {courses.map(course => <Course key={course.id} course={course} />)}
  </>)
}

const totalOfCours = (course: CourseItem) => course.parts.reduce((acc, cur) => acc + cur.exercises, 0)

const Course = (props: { course: CourseItem }) => <>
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


