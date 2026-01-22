const serverData = {
  id: "SVR-PROD-99",
  location: "Makassar",
  specs: {
    cpu: "Intel Xeon",
    ram: "16GB",
    storage: "1TB SSD"
  },
  apps: ["Nginx", "Docker", "PostgreSQL", "Redis", "Jenkins"]
};

const {id, location: wilayah} = serverData
const { ram } = serverData.specs

const [webServer, container,...databaseAndTools] = serverData.apps

const updateServerData = {
    ...serverData,
    status: "active",
    specs: {
        ...serverData.specs,
        ram: "64GB"
    }
};

console.log(`server ${id} di ${wilayah} menggunakan ${webServer} dan ${container}. RAM saat ini: ${ram}`);
console.log(updateServerData);