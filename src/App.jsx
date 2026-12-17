import './App.css'

function App()
{
   return (
    <main>
      <header>
        <p>The wizarding world</p>
        <h1>Abhinandan Viroje</h1>
        <p>Java Developer Fresher</p>
      </header>

      <section>
        <h2>About Me</h2>
        <p>
          Hi, I’m Abhinandan, a software developer with a Master of Computer Applications, currently seeking opportunities in software development. I’m especially interested in Java backend development, with skills in Spring Boot, REST APIs, databases, and core programming concepts. I enjoy solving problems, learning new technologies, and contributing to useful software.
        </p>
        <h2>What I'm Learning</h2>
        <ul>
          <li>HTML - organizing page content</li>
          <li>CSS - choosing colors and arranging layout</li>
          <li>JavaScript - Adding behaviour and interaction</li>
          <li>React - building pages from reusable components</li>
          </ul>
          <h2>My Projects</h2>
          <p>
            Personal Profile Page — A responsive portfolio built with React and CSS to
            introduce my background and the technologies I’m learning.
          </p>
      </section> 

      <section>
        <h2> Connect with me</h2>
        <p>
          <a
            href="https://github.com/AbhinandanSViroje"
            target="_blank"
            rel="noreferrer"
            >
            GitHub
            </a>
            {'  '}
           <a
            href="https://www.linkedin.com/in/abhinandansviroje"
            target="_blank"
            rel="noreferrer"
            >
            LinkedIn
          </a>
        </p>
      </section>  
    </main>
   )
}

export default App