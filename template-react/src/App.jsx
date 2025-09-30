import './App.css';
import { content } from './content/content';

const App = () => {
  return (
    <>

      {/* header  */}
      <section style={{marginBottom: '100px'}}>
        <h2>{content.title}</h2>
        <h1>{content.heading}</h1>
      </section>

      {/* contact  */}
      <p>Phone: {content.phone}</p>
      <p>Address: {content.address}</p>
    </>
  );
};

export default App;