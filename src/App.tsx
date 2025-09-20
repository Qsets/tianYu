import { GlobalStyles } from './styles/GlobalStyles';
import { ResponsiveLayout } from './components/layout/ResponsiveLayout';
import { CompanyIntro } from './components/sections/CompanyIntro';
import { DesignerTeams } from './components/sections/DesignerTeams';
import { Portfolio } from './components/sections/Portfolio';
import { EnhancedFeatures } from './components/sections/EnhancedFeatures';
import { Contact } from './components/sections/Contact';

function App() {
  const isDevelopment = process.env.NODE_ENV === 'development';
  
  return (
    <>
      <GlobalStyles />
      <ResponsiveLayout showBreakpointIndicator={isDevelopment}>
        <CompanyIntro />
        <DesignerTeams />
        <Portfolio />
        <EnhancedFeatures />
        <Contact />
      </ResponsiveLayout>
    </>
  );
}

export default App;
