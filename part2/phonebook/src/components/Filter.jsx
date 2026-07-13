const Filter = ({ newFilter, handleNewFilter }) => (
  <div>
    Filter shown with <input value={newFilter} onChange={handleNewFilter} />
  </div>
)

export default Filter
