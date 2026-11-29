import React from 'react';
import ScenarioLab from './ScenarioLab';
import {scenarios,evaluate} from './forensicLabs';
export default function ForensicLab({id,page}){return <ScenarioLab key={id} lab={scenarios[id]} evaluate={evaluate} id={id} page={page}/>;}
