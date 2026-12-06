import { useState } from 'react'
import demos from './data/demos.json'
import heroImage from './assets/CherryBlossomHeroPortfolio.png'
import worksImage from './assets/ViewMyWorks.png'

import backImage from './assets/Back.png'
import listBackground from './assets/BackForList.png'

import './App.css'

function App() {
  const [showWorks, setShowWorks] = useState(false)

  // 最初の画面：ポートフォリオの表紙
  if (!showWorks) {
    return (
      <main className="hero-screen">
        <img
          className="hero-background"
          src={heroImage}
          alt="Portfolio"
        />

        <button
          className="works-button"
          onClick={() => setShowWorks(true)}
        >

		 <img src={worksImage} alt="ViewMyWorks" />
        </button>
      </main>
    )
  }

  // 2番目の画面：Demo List
  return (
    <main className="works-screen">
		<h1>My Portfolio</h1>

		<div className="list-content">
			<button
			className="back-button"
			onClick={() => setShowWorks(false)}
			>
			<img src={backImage} alt="Back" />
			</button>

			<img
			className="list-background"
			src={listBackground}
			alt="list"
			/>

		<p>Development Portfolio</p>

		<h2>Demo List</h2>

			<div className="demo-grid">
				{demos.map((demo) => (
				<section className="demo-card" key={demo.id}>
					{demo.url && (
						<a href={demo.url} target="_blank" rel="noopener noreferrer">
							View Demo
						</a>
					)}

					<h3>{demo.id}. {demo.title}</h3>

					<p>{demo.description}</p>

					<div className="demo-info">
					<span>Category: </span>
					<strong>{demo.category}</strong>
					</div>

					<div className="demo-info">
					<span>Tech Stack: </span>
					<strong>{demo.techStack.join(' / ')}</strong>
					</div>

					<div className="demo-info">
					<span>Status:</span>
					<strong>{demo.status}</strong>
					</div>
				</section>
				))}
			</div>
		</div>
	</main>
  )
}

export default App