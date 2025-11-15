import Input from "./components/Input"
import { useState } from "react"

function App() {
  // const [emiData , setEmiData] = useState({cost : 0 , interest : 10 , fee : 1 ,downpayment : 0,tenure :12,emi :0 });
   const [cost, setCost] = useState(0);
  const [interest, setInterest] = useState(10);
  const [fee, setFee] = useState(1);
  const [downPayment, setDownPayment] = useState(0);
  const [tenure, setTenure] = useState(12);
  const [emi, setEmi] = useState(0);


  console.log("outsiide the dp",calcEMI(downPayment) , emi);


  function calcEMI(dp){
      if(!cost) return;

      const loanAmount = cost - dp;
      const rateOfInterest = interest / 100;
      const numOfYears = tenure/12;
      const EMI = (loanAmount * rateOfInterest * (1+rateOfInterest)**numOfYears) / ((1+rateOfInterest)**numOfYears -1);
      return Number((EMI/12).toFixed(0)); 
  }

  function calcDP(emi){
    if (!cost) return;

    const downPaymentPercent = 100 - (emi / calcEMI(0)) * 100;
    console.log("inside the calcDP",downPaymentPercent);
    return Number((downPaymentPercent / 100) * cost).toFixed(0);
  }
  

  function updateEMI(e){
    if(!cost) return;

    let dp = Number(e.target.value);
    setDownPayment(dp.toFixed(0));
    const emi = calcEMI(dp);
    setEmi(emi);
  }
 
  const updateDownPayment = (e) => {
    if (!cost) return;

    const emi = Number(e.target.value);
    setEmi(emi.toFixed(0));

    const dp = calcDP(emi);
    setDownPayment(dp);
  };
  

  return (
    <>
      <h3>EMI CALCULATOR</h3>
      <Input title="Total Cost of Asset" state={cost} stateFunction={setCost}></Input>
      <Input title="Interest Rate in (%)" state={interest} stateFunction={setInterest}></Input>
      <Input title="Processing Fee in (%)" state={fee} stateFunction={setFee}></Input>

      <div className="emi_downpayment_container">
          <div className="dp">
            <label> <b>Down Payment</b> </label>
            <h4>Total Downpayment - {}</h4>
            <input type="range" min={0} max={cost} value={downPayment} onChange={(e)=>updateEMI(e)}></input>
            <div className="labels">
              <span>{0}%</span>
              <span>{downPayment}</span>
              <span>{100}%</span>
            </div>
          </div>
          <div className="dp">
            <label> <b>Loan per Month </b></label>
            <h4>Total Loan Amount - {}</h4>
            <input type="range" min={0} max={calcEMI(0)} value={emi} onChange={(e)=>updateDownPayment(e)}></input>
            <div className="labels">
              <span>{0}</span>
              <span>{emi}</span>
              <span>{calcEMI(0)}</span>
            </div>
          </div>

      </div>
      
      
    </>
  )
}

export default App
