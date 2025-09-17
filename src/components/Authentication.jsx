function Authentication() {
 return (
  <>
   <h2 className="sign-up-text">SignUp / Login</h2>
   <p>Sign in into your Account</p>
   <input type="email" placeholder="email" />
   <input type="password" placeholder="**********" />
   <button>
    <p>Submit</p>
   </button>
   <br />
   <div className="register-content">
    <p>Don&apos;t Have An Account?</p>
    <button>
     <p>Sign Up</p>
    </button>
   </div>
  </>
 );
}

export default Authentication;
