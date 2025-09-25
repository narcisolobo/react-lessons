import CheersButton from './CheersButton';
import CongratsButton from './CongratsButton';
import DoNotPressButton from './DoNotPressButton';
import IMeanItButton from './IMeanItButton';

function Hero() {
  return (
    <div className="card shadow mb-3">
      <div className="card-body">
        <h1 className="display-3">Toasty!</h1>
        <h2 className="lead mb-4">Click these buttons for toasty goodness.</h2>
        <div
          className="btn-group w-100"
          role="group"
          aria-label="Basic example">
          <CheersButton />
          <CongratsButton />
          <DoNotPressButton />
          <IMeanItButton />
        </div>
      </div>
    </div>
  );
}

export default Hero;
