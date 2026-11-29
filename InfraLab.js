import React from 'react';
import ScenarioLab from './ScenarioLab';
import {scenarios,evaluate} from './infraLabs';
export default function InfraLab({id,page}){return <ScenarioLab key={id} lab={scenarios[id]} evaluate={evaluate} id={id} page={page}/>;}
