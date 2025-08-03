// Import the core React library and ReactDOM to render to the page
import React, {useState,useEffect} from "react";
import ReactDOM from "react-dom/client";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar,Line } from 'react-chartjs-2';

//required to register
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend ,LineElement,PointElement,);
import './App.css';
// Create a functional component called App

   
 const mockData = {
  labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], // X-axis (days)
  datasets: [
    {
      label: 'Soil Moisture (%)',
      data: [45, 50, 55, 48, 60, 53, 49], // Y-axis values
      backgroundColor: 'rgba(75, 192, 192, 0.2)', // fill color
      borderColor: 'rgba(75, 192, 192, 1)',       // line color
      borderWidth: 2,
      fill: true,
      tension: 0.3, // smooth line
    },
  ],
};

const options = {
  responsive: true,
  plugins: {
    legend: { position: 'top' },
    title: { display: true, text: 'Moisture Levels Over Time' },
  },
};




//need to export function as it will be used in similar file
export default function DisplayGraph({option}){
  let str = "";
  console.log({option});
  if(option == "bar"){
    str = (<Bar data={mockData} options={options} />);
    }else if(option == "line"){
      str = (<Line data={mockData} options={options} />);
    }
  //return(<Bar data={mockData} options={options} />)
  return str;
};




