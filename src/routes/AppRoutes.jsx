import { lazy } from 'react';
import { Routes, Route } from 'react-router';
import { paths } from './paths.js';

import App from '../App.jsx';
import NotFound from '../pages/Not-found.jsx';
import DocumentationLayout from '../components/layout/Documentation-layout.jsx';

const Introduction = lazy(function () { return import('../pages/getting-started/Introduction.jsx'); });
const Installation = lazy(function () { return import('../pages/getting-started/Installation.jsx'); });

const BrowseFlag = lazy(function () { return import('../pages/explore/Browse-flag.jsx'); });
const FlagRatio = lazy(function () { return import('../pages/explore/Flag-ratio.jsx'); });
const TypesOfFlags = lazy(function () { return import('../pages/explore/Types-of-flags.jsx'); });
const CustomSizing = lazy(function () { return import('../pages/explore/Custom-sizing.jsx'); });

const About = lazy(function () { return import('../pages/project/About.jsx'); });
const Changelog = lazy(function () { return import('../pages/project/Changelog.jsx'); });
const License = lazy(function () { return import('../pages/project/License.jsx'); });
const FlagAttribution = lazy(function () { return import('../pages/project/Flag-attribution.jsx'); });

export default function AppRoutes() {
  return (
    <Routes>
      <Route path={paths.home} element={<App />} />

      <Route element={<DocumentationLayout />}>
        <Route path={paths.introduction} element={<Introduction />} />
        <Route path={paths.installation} element={<Installation />} />

        <Route path={paths.browseFlags} element={<BrowseFlag />} />
        <Route path={paths.flagRatio} element={<FlagRatio />} />
        <Route path={paths.typesOfFlags} element={<TypesOfFlags />} />
        <Route path={paths.customSizing} element={<CustomSizing />} />

        <Route path={paths.about} element={<About />} />
        <Route path={paths.changelog} element={<Changelog />} />
        <Route path={paths.license} element={<License />} />
        <Route path={paths.flagAttribution} element={<FlagAttribution />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}