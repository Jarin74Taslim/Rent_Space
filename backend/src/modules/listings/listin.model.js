import mongoose from "mongoose";

const listingSchema = new mongoose.Schema({
  

    propertyType: {
      type: String,
      enum: ["Apartment", "House", "Room", "Commercial"],
      required: true
    },

    
    bedrooms: {
      type: Number,
      required: true
    },

    bathrooms: {
      type: Number,
      required: true
    },

    area: {
      type: Number,
      required: true
    },

    address: {
      type: String,
      required: true
    },

    city: {
      type: String,
      required: true
    },

    images: {
      type: [String],
      default: []
    },

    amenities: {
      type: [String],
      default: []
    },

    available: {
      type: Boolean,
      default: true
    },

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
    distric: {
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
      required: true,
      default:""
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




    
},
{timestamps:true}
)
listingSchema.index({})
