interface IReports{
    getJsonData(data: string):string;
}

class XmlDataProvider{
    getXmlData(data: string):string{
        const sep = data.indexOf(":");
        const name = data.substring(0,sep);
        const id = data.substring(sep+1);
        return "<user>"+
        "<name>"+name+"</name>"
        +"<id>"+id+"</id>"
        +"</user>";
    }
}

class XmlDataProviderAdapter implements IReports{
    private xmlProvider:XmlDataProvider;
    constructor(xmlProvider:XmlDataProvider){
        this.xmlProvider=xmlProvider;
    }
    getJsonData(data: string): string {
        const xml=this.xmlProvider.getXmlData(data);
        const startName=xml.indexOf("<name>")+6;
        const endName=xml.indexOf("</name>");
        const name = xml.substring(startName,endName);
        const startid=xml.indexOf("<id>")+4;
        const endid=xml.indexOf("</id>");
        const id = xml.substring(startid,endid);
        return "{"+"\"name\":"+"\""+name+"\""+","+"\"id\":"+id+"}";
    }
}

class Client{
    getReport(report:IReports,rawData:string){
        console.log("Processed JSON: "+report.getJsonData(rawData));
    }
}

class AdapterPattern{
    public static main(){
        const xmlProv=new XmlDataProvider();
        const adapter=new XmlDataProviderAdapter(xmlProv);
        const client=new Client();
        client.getReport(adapter,"Garvit:26");
    }
}

AdapterPattern.main();
