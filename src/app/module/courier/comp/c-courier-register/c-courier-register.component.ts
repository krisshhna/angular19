import { Component } from '@angular/core';
import { courierForm } from '../../../../common/forms/formSchema';
import { FormArray, FormBuilder, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-c-courier-register',
  standalone: false,
  templateUrl: './c-courier-register.component.html',
  styleUrl: './c-courier-register.component.css'
})
export class CCourierRegisterComponent {
  courierRecord:FormGroup;
  constructor(public fb:FormBuilder){
    this.courierRecord = courierForm(this.fb);
  }

  courierSubmit(){
    console.log(this.courierRecord.value);
  }

  get apiEndPoint(){
    return this.courierRecord.get('apiEndPoint') as FormArray;
  }

  getValue(rec:Event){
    const val = (rec.target as HTMLInputElement).value;
    this.courierRecord.get('partnerCode')?.setValue(val.toUpperCase().replace(/\s+/g,''));
  }
}
