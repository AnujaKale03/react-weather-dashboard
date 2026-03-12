import { getSearchHistory } from "../utils/history";


function SearchHistory({ onSelect }) {

  const history = getSearchHistory();

  if (!history.length) return null;

  return (

    <div className="history">

      <h3>Recent Searches</h3>

      {history.map((city, index) => (

        <button key={index} onClick={() => onSelect(city)}>
          {city}
        </button>

      ))}

    </div>

  );

}

export default SearchHistory;