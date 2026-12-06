// App.jsx — all routes. HashRouter keeps URLs like #/projects/weather-wardrobe,
// so GitHub Pages never shows its own 404 when a page is refreshed.
// "case-study" is a fixed word, so React Router picks that route before the :name route.
// Rajabbaev Nazarbek · 202637334

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="projects" element={<Projects />} />
          <Route path="projects/case-study/:id" element={<CaseStudy />} />
          <Route path="projects/:name" element={<RepoDetail />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
