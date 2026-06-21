import './App.css';

export function App() {
  return (
    <main className="app-shell">
      <aside className="app-sidebar">
        <div className="panel">
          <h2 className="panel-title">Tạo ảnh Collage</h2>
          <p className="panel-description">
            Upload ảnh, chọn layout, chỉnh sửa và export ảnh collage trực tiếp trên trình duyệt.
          </p>
        </div>

        <div className="panel">
          <h3 className="section-title">Photos</h3>
          <button className="primary-button" type="button">
            Upload ảnh
          </button>
        </div>

        <div className="panel">
          <h3 className="section-title">Layouts</h3>
          <p className="muted-text">Layout picker sẽ được thêm ở bước sau.</p>
        </div>
      </aside>

      <section className="app-editor">
        <div className="canvas-wrapper">
          <div className="canvas-placeholder">
            <span>Canvas Preview</span>
          </div>
        </div>
      </section>

      <aside className="app-inspector">
        <div className="panel">
          <h3 className="section-title">Settings</h3>

          <div className="field">
            <label>Aspect Ratio</label>
            <select defaultValue="1:1">
              <option value="1:1">1:1</option>
              <option value="4:5">4:5</option>
              <option value="9:16">9:16</option>
              <option value="16:9">16:9</option>
            </select>
          </div>

          <div className="field">
            <label>Background</label>
            <input type="color" defaultValue="#ffffff" />
          </div>
        </div>

        <div className="panel">
          <h3 className="section-title">Export</h3>
          <button className="secondary-button" type="button">
            Export PNG
          </button>
        </div>
      </aside>
    </main>
  );
}