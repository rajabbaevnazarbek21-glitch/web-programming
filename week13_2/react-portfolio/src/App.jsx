// App.jsx — all routes. HashRouter keeps URLs like #/projects/weather-wardrobe,
// so GitHub Pages never shows its own 404 when a page is refreshed.
// Rajabbaev Nazarbek · 202637334

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="projects" element={<Projects />} />
          <Route path="projects/:id" element={<ProjectDetail />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
