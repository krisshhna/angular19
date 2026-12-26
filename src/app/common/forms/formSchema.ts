import { FormBuilder, Validators } from "@angular/forms";

export function shopDetail(fb:FormBuilder){
    return fb.group({
        _id:        [''],
        name:       ['',[Validators.required]],
        address:    ['',[Validators.required]],
        gstNumb:    ['',[Validators.required]],
        allServ:    fb.array([])
    });
}

export function courierForm(fb:FormBuilder){
    return fb.group({
        partnerName:    ['',[Validators.required]],
        partnerCode:    ['',[]],
        prefix:         ['',[Validators.required]],
        integration:    ['',[Validators.required]],
        baseUrl:        ['',[Validators.required]],
        apiEndPoint:    bindValue(fb),
        authDetails:fb.group({
            userName:   ['',[Validators.required]],
            password:   ['',[Validators.required]],
            secretKey:  ['',[Validators.required]],
        }),
        status:         ['',[Validators.required]], // how to add enum
        tokenDetails:   fb.group({
            accessToken:[''],
            refreshToken:[''],
        })
    })
}

export function bindValue(fb:FormBuilder){
    let val = ['genOrder','genMethod' ,'canOrder' ,'canMethod' , 'trackOrder', 'trackMethod', 'refreshToken', 'refreshMethod'];
    return fb.array(val.map((item)=>fb.group({
        name:   [item],
        value:  ['',[Validators.required]]
    })))
}