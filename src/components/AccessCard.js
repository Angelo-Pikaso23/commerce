import React from "react";

const AccessCard = () => {
    return (
        <div className="w-48 p-4 bg-[#1E293B] border border-[#27344a] rounded-lg sp shadow-md transform hover:scale-105 transition-transform duration-300 ease-in-out">
            <div className="p-3">
                <h2 className="text-xl text-gray-600 font-semibold">Ingresa a tu..</h2>
                <img className="img-Acc object-cover rounded-t-lg" alt="Card Image" src="Oferta.png" />
                <p className="text-gray-600">
                    Disfruta de ofertas y Compras sin limites
                </p>
            </div>
            <div className="flex justify-between items-center mt-3">
                    <button className="text-blue bg-blue-500  hover:bg-[#0b1230e3] px-4 py-2 rounded-lg w-fit ease duration-300 flex gap-1 items-center group ">
                        <p className="text-[0.98rem]">
                            Mostrar productos
                        </p>

                        
                        
                    </button>
                </div>
        </div>
    );
};

const ProductAccess = () => {
    return (
        <div className="flex flex-wrap justify-center gap-4">
            <AccessCard />
            <AccessCard />
            <AccessCard />
            <AccessCard />
            <AccessCard />
        </div>
    );
};

export { AccessCard, ProductAccess };