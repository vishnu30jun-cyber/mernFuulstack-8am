import React from 'react'
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate()
  return (
    <div className="container ">
      <div
        className="row  d-flex align-items-center "
        style={{ height: "90vh" }}
      >
        <div className="col-4 mx-auto bg-info">
          <form action="" className="">
            <div className="form-floating my-3">
              <input
                type="text"
                className="form-control"
                id="floatingInputEmail"
                placeholder="name@example.com"
                name="email"
                // value={email}
                // onChange={(e) =>
                //   dispatch(getUserData({ [e.target.name]: e.target.value }))
                // }
              />
              <label htmlFor="floatingInputEmail">Email</label>
            </div>

            <div className="form-floating mb-3">
              <input
                type="password"
                className="form-control"
                id="floatingInputPassword"
                placeholder="name@example.com"
                name="password"
                // value={address}
                // onChange={(e) =>
                //   dispatch(getUserData({ [e.target.name]: e.target.value }))
                // }
              />
              <label htmlFor="floatingInputPassword">Password</label>
            </div>
            <p className="text-center">
              new User{" "}
              <span
                onClick={() => navigate("/register")}
                className="text-success pointer"
                style={{ cursor: "pointer" }}
              >
                Sign up
              </span>
            </p>
            <div className="text-center my-2">
              <button
                type="button"
                className="btn btn-success"
                // onClick={handleAdd}
              >
                SignIn
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login