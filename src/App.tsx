import { observer } from 'mobx-react-lite';
import { taglineStore } from './store/TaglineStore';
import { TaglineElement } from './components/Tagline/TaglineElement';
import './App.css';

const App = observer(() => {
  return (
    <div className="app-container">
      <TaglineElement store={taglineStore} />
    </div>
  );
});

export default App;
