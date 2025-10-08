import IdeasList from './components/IdeasList';

const Home = () => {
  return (
    <div>
      <h1 className="text-xl font-semibold text-gray-100 p-10">Ideas Voting</h1>

      <div className="px-10">
        <IdeasList />
      </div>
    </div>
  );
};

export default Home;
