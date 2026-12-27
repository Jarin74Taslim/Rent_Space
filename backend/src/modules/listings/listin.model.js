import mongoose from "mongoose";

const listingSchema = new mongoose.Schema({
   owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    title: {
      type: String,
      required: true,
      trim: true
    },

    description: {
      type: String,
      required: true
    },
    category: {
      type: String,
      enum: [
        "subject",
        "hostel",
        "mass-seat",
        "Bachelor-Room",
        "dayli-room",
        "hourly-room",
        "meeting-room",
        "event-Space",
         "Storage",
        "garage",
        "others"
      ],
      index: true
    },
    rentalUnits: {
      type: Number,
      required: true,
      enum:[
          'hour',
          'day','month',
          'long_term'
      ],
      index:true
    },
    district: {
      type: String,
      required: true,
      index:true
    },
     area: {
      type: String,
      required: true,
      index:true
    },
     adressdetails: {
      type: String,
      default:""
    },
    serviceCherge:{
      type:Number,
      min:0,
      default:0
    },
    utilityCherge:{
      type:Number,
      min:0,
      default:0
    },
    houserules:{
        type:String,
        default:""

    },
    photos:[
        {
            type:String
        }
    ],
    views: {
      type:Number,
      default: 0
    },
    verified: {
      type:Boolean,
      default: true
    },
    status:{
      type:String,
      enum:[ 
        'available',
        'pending-visit',
        'booked',
        'reneted-out'
      ],
      index:true

    }




    
},
{timestamps:true}
)
listingSchema.index({district:1 , area:1, category:1, status:1})
export default mongoose('listing', listingSchema)