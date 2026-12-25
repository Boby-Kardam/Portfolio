import React from 'react';
import './style.css';

function Contact() {
  return (
    <div>
      <section className="contact" id="contact">
        <div className="contact-text">
          <h2>Contact <span className='span'>Me</span></h2>
          <h4>Let's Work Together</h4>
          <p>I am a passionate Full Stack Web Developer with knowledge of React.js,
  JavaScript, HTML, CSS, and modern web technologies. I am always excited
  to work on new projects, learn new skills, and create user-friendly web
  applications. Feel free to contact me for job opportunities, collaborations,
  or any exciting projects.</p>
          
          <ul className="contact-list">
            <li><i className='bx bxs-send' style={{color: '#00eeff'}}></i>bobykardam90@gmail.com</li>
            <li><i className='bx bxs-phone'></i>0123456789</li>
          </ul>
          
          <div className="contact-icons">
            <a href="https://www.facebook.com/saurabh.barar.50" target="_blank" rel="noopener noreferrer"><i className='bx bxl-facebook-circle'></i></a>
            <a href="https://x.com/BobyKardam90" target="_blank" rel="noopener noreferrer"><i className='bx bxl-twitter'></i></a>
            <a href="https://www.instagram.com/b.o.b.y_k.a.r.d.a.m" target="_blank" rel="noopener noreferrer"><i className='bx bxl-instagram-alt'></i></a>
            <a href="https://www.linkedin.com/in/boby-kardam-7729ba19a/" target="_blank" rel="noopener noreferrer"><i className='bx bxl-linkedin-square'></i></a>
          </div>
        </div>

        <div className="contact-form">
          <form action="">
            <input type="text" placeholder="Name" required />
            <input type="email" placeholder="abc@gmail.com" required />
            <input type="text" placeholder="Enter your subject" />
            <textarea name="" id="" cols="40" rows="10" placeholder="Enter your message here.."></textarea>
            <input type="submit" value="Save" className="send" />
          </form>
        </div>
      </section>

      <section>
        <div className="last-text">
          <p>Developed with love by Boby Kardam @ 2024.</p>
        </div>
      </section>
    </div>
  );
}

export default Contact;
