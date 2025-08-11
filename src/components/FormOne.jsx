import React from 'react'

const FormOne = () => {
  return (
    <div>
      <div className='d-flex justify-content-between'>
        <input  className='col-6 ms-5 form-control-sm' type='text' placeholder='Your tesk' />
        <button className='col-2 me-5 btn btn btn-primary'> <i class="fa-solid fa-plus"></i> Add</button>
      </div>
    </div>
  )
}

export default FormOne;
