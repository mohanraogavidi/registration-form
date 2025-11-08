import './App.css';
import right_img from "./assets/right_img.png";
import arrow from "./assets/arrow_icon.png";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useState } from 'react';

function App() {

  const [formData, setFormData] = useState({ name: '', email: '',number: '', date: '', salary: '', message: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const url = "https://script.google.com/macros/s/AKfycbygt281qxxw0FczPK8QeIKElD-kLrL1rRtguja91tUMjsWjba2NQ3yRo36KDUNOS7F7/exec";

   const formDataToSend = new FormData();
    formDataToSend.append("name", formData.name);
    formDataToSend.append("email", formData.email);
    formDataToSend.append("message", formData.message);
    formDataToSend.append("date", formData.date);
    formDataToSend.append("number", formData.number);
    formDataToSend.append("salary", formData.salary);

    fetch(url, {
      method: "POST",
      body: formDataToSend,
    })
      .then(() => {
        toast.success("Data added to Google Sheet!");
      })
      .catch((error) => {
        console.error("Google Sheets error:", error);
        toast.error(" Failed to send to Google Sheets.");
      });

    const data = new FormData();
    data.append("access_key", "ccf78542-fe67-4d10-83c2-d998144a5653");
    data.append("name", formData.name);
    data.append("email", formData.email);
    data.append("number", formData.number);
    data.append("date", formData.date);
    data.append("salary", formData.salary);
    data.append("message", formData.message);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data,
      });

      if (response.ok) {
        toast.success("✅ Message sent successfully!");
        setFormData({
          name: "",
          email: "",
          number: "",
          date: "",
          salary: "",
          message: "",
        });
      } else {
        toast.error("Failed to send message.");
      }
    } catch (error) {
      toast.error("Error sending message.");
    }
  };
  return (
    <div className="App">
      <form onSubmit={handleSubmit} className='contact-left'>
        <div className='contact-left-title'>
          <h2>Get in touch</h2>
          <hr/>
        </div>
        {/* <input type='text' name='name' placeholder='Your Name' className='contact-inputs' required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})}/> */}
        <input type="text" name="name" placeholder="Your Name" className='contact-inputs' required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })}/>
        <input type='email' name='email' placeholder='Your Email' className='contact-inputs' required value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})}/>
        <input type='tel' name='number' placeholder='Your Number' className='contact-inputs' required value={formData.number} onChange={(e) => setFormData({...formData, number: e.target.value})}/>
        <div>
            <input type='date' name='date' placeholder='Joining Date' className='contact-input' required value={formData.date} onChange={(e) => setFormData({...formData, date: e.target.value})}/>
            <input type="text" name="salary" placeholder="Your Salary" className="contact-input" required value={formData.salary} onChange={(e) => setFormData({ ...formData, salary: e.target.value })}/>
        </div>
        <textarea name='message' placeholder='Your Message' className='contact-inputs' required value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})}></textarea>
        <button type='submit'>Submit <img src={arrow} alt=''/></button>
      </form>
      <div className='contact-right'>
        <img src={right_img} alt='' />
      </div>
      <ToastContainer />
    </div>
  );
}

export default App;
